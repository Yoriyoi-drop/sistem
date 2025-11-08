#!/usr/bin/env python3
"""
System Diagnostics & Auto-Fix Tool
Comprehensive health check, port management, and service recovery
"""

import subprocess
import sys
import os
import time
import json
import psutil
import requests
from datetime import datetime

class SystemDiagnostics:
    def __init__(self):
        self.results = {
            'timestamp': datetime.now().isoformat(),
            'os': os.name,
            'python_version': sys.version,
            'checks': {}
        }
    
    def check_libraries(self):
        """Check if required libraries are installed"""
        required = ['requests', 'psutil', 'prometheus_client', 'paramiko', 
                   'pyjwt', 'cryptography', 'loguru', 'python-dotenv', 'pytest']
        
        missing = []
        for lib in required:
            try:
                __import__(lib)
            except ImportError:
                missing.append(lib)
        
        self.results['checks']['libraries'] = {
            'status': 'pass' if not missing else 'fail',
            'missing': missing,
            'total_required': len(required)
        }
        
        if missing:
            print(f"❌ Missing libraries: {', '.join(missing)}")
            return False
        else:
            print("✅ All required libraries installed")
            return True
    
    def check_ports(self):
        """Check port availability and processes"""
        ports_info = {}
        
        for port in [8080, 9090]:
            connections = psutil.net_connections()
            port_used = False
            process_info = None
            
            for conn in connections:
                if conn.laddr.port == port and conn.status == 'LISTEN':
                    port_used = True
                    try:
                        proc = psutil.Process(conn.pid)
                        process_info = {
                            'pid': conn.pid,
                            'name': proc.name(),
                            'cmdline': ' '.join(proc.cmdline())
                        }
                    except:
                        process_info = {'pid': conn.pid, 'name': 'unknown'}
                    break
            
            ports_info[port] = {
                'available': not port_used,
                'process': process_info
            }
            
            status = "🟢 Available" if not port_used else f"🔴 Used by PID {process_info['pid']}"
            print(f"Port {port}: {status}")
        
        self.results['checks']['ports'] = ports_info
        return ports_info[8080]['available'] and ports_info[9090]['available']
    
    def kill_port_process(self, port):
        """Kill process using specified port"""
        connections = psutil.net_connections()
        
        for conn in connections:
            if conn.laddr.port == port and conn.status == 'LISTEN':
                try:
                    proc = psutil.Process(conn.pid)
                    print(f"🔪 Killing process {proc.name()} (PID: {conn.pid}) on port {port}")
                    proc.terminate()
                    time.sleep(2)
                    if proc.is_running():
                        proc.kill()
                    return True
                except Exception as e:
                    print(f"❌ Failed to kill process: {e}")
                    return False
        return False
    
    def check_system_resources(self):
        """Check system CPU, memory, disk usage"""
        cpu_percent = psutil.cpu_percent(interval=1)
        memory = psutil.virtual_memory()
        disk = psutil.disk_usage('/')
        
        resources = {
            'cpu_percent': cpu_percent,
            'memory_percent': memory.percent,
            'memory_available_gb': memory.available / (1024**3),
            'disk_percent': disk.percent,
            'disk_free_gb': disk.free / (1024**3)
        }
        
        self.results['checks']['resources'] = resources
        
        print(f"💻 CPU: {cpu_percent}%")
        print(f"🧠 Memory: {memory.percent}% ({resources['memory_available_gb']:.1f}GB free)")
        print(f"💾 Disk: {disk.percent}% ({resources['disk_free_gb']:.1f}GB free)")
        
        # Check if resources are healthy
        healthy = cpu_percent < 90 and memory.percent < 90 and disk.percent < 90
        return healthy
    
    def test_service_endpoints(self):
        """Test if services are responding"""
        endpoints = {
            'backend': 'http://localhost:8080/health',
            'agent': 'http://localhost:9090/health'
        }
        
        results = {}
        for name, url in endpoints.items():
            try:
                response = requests.get(url, timeout=5)
                results[name] = {
                    'status': 'up',
                    'status_code': response.status_code,
                    'response_time': response.elapsed.total_seconds()
                }
                print(f"✅ {name.title()}: {response.status_code} ({response.elapsed.total_seconds():.2f}s)")
            except Exception as e:
                results[name] = {
                    'status': 'down',
                    'error': str(e)
                }
                print(f"❌ {name.title()}: {e}")
        
        self.results['checks']['endpoints'] = results
        return all(r['status'] == 'up' for r in results.values())
    
    def auto_fix_ports(self):
        """Automatically fix port conflicts"""
        print("🔧 Auto-fixing port conflicts...")
        
        ports_fixed = []
        for port in [8080, 9090]:
            connections = psutil.net_connections()
            for conn in connections:
                if conn.laddr.port == port and conn.status == 'LISTEN':
                    if self.kill_port_process(port):
                        ports_fixed.append(port)
                    break
        
        if ports_fixed:
            print(f"✅ Fixed ports: {ports_fixed}")
            time.sleep(2)  # Wait for ports to be released
        
        return len(ports_fixed) > 0
    
    def install_missing_libraries(self):
        """Install missing Python libraries"""
        missing = self.results['checks']['libraries']['missing']
        if not missing:
            return True
        
        print(f"📦 Installing missing libraries: {', '.join(missing)}")
        
        try:
            cmd = [sys.executable, '-m', 'pip', 'install'] + missing
            result = subprocess.run(cmd, capture_output=True, text=True)
            
            if result.returncode == 0:
                print("✅ Libraries installed successfully")
                return True
            else:
                print(f"❌ Installation failed: {result.stderr}")
                return False
        except Exception as e:
            print(f"❌ Installation error: {e}")
            return False
    
    def generate_report(self):
        """Generate diagnostic report"""
        report_file = f"diagnostic_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
        
        with open(report_file, 'w') as f:
            json.dump(self.results, f, indent=2)
        
        print(f"📊 Diagnostic report saved: {report_file}")
        return report_file
    
    def run_full_diagnostic(self, auto_fix=True):
        """Run complete system diagnostic"""
        print("🔍 Running System Diagnostics...")
        print("=" * 50)
        
        # Check libraries
        libs_ok = self.check_libraries()
        if not libs_ok and auto_fix:
            self.install_missing_libraries()
            libs_ok = self.check_libraries()
        
        # Check ports
        ports_ok = self.check_ports()
        if not ports_ok and auto_fix:
            self.auto_fix_ports()
            ports_ok = self.check_ports()
        
        # Check system resources
        resources_ok = self.check_system_resources()
        
        # Test endpoints
        endpoints_ok = self.test_service_endpoints()
        
        # Generate report
        report_file = self.generate_report()
        
        print("\n" + "=" * 50)
        print("📋 Diagnostic Summary:")
        print(f"✅ Libraries: {'OK' if libs_ok else 'FAIL'}")
        print(f"✅ Ports: {'OK' if ports_ok else 'FAIL'}")
        print(f"✅ Resources: {'OK' if resources_ok else 'FAIL'}")
        print(f"✅ Endpoints: {'OK' if endpoints_ok else 'FAIL'}")
        
        overall_health = all([libs_ok, ports_ok, resources_ok])
        print(f"\n🏥 Overall System Health: {'HEALTHY' if overall_health else 'NEEDS ATTENTION'}")
        
        return overall_health

def main():
    """Main diagnostic function"""
    diagnostics = SystemDiagnostics()
    
    if len(sys.argv) > 1 and sys.argv[1] == '--no-fix':
        auto_fix = False
    else:
        auto_fix = True
    
    health = diagnostics.run_full_diagnostic(auto_fix=auto_fix)
    
    if not health:
        print("\n⚠️ System needs attention. Run with auto-fix enabled.")
        sys.exit(1)
    else:
        print("\n🎉 System is ready for operation!")
        sys.exit(0)

if __name__ == "__main__":
    main()