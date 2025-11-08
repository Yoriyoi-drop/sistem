import string
import secrets
import random

def generate_secure_password(length=10):
    if length < 10:
        raise ValueError("Panjang password minimal 4 karakter")

    # Set karakter
    upper = string.ascii_uppercase
    lower = string.ascii_lowercase
    digits = string.digits
    symbols = string.punctuation

    # Pastikan minimal 1 karakter dari setiap kategori
    password = [
        secrets.choice(upper),
        secrets.choice(lower),
        secrets.choice(digits),
        secrets.choice(symbols)
    ]

    # Sisa karakter bebas campuran
    all_chars = upper + lower + digits + symbols
    password += [secrets.choice(all_chars) for _ in range(length - 1)]

    # Acak urutannya agar tidak berurutan
    random.shuffle(password)

    return ''.join(password)

# Generate password 10 karakter
print(generate_secure_password(10))
