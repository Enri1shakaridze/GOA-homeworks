# 1) დაწერეთ კოდი, რომელიც:
# try-ში ბეჭდავს "Trying..."
# except-ში ბეჭდავს "Error encountered"
# finally-ში ბეჭდავს "Code cleanup is done"

try:
    print('Trying...')
except:
    print('Error encountered')
finally: 
    print("Code cleaanup is done")

# 2) შექმენით ფუნქცია divide(a, b) რომელიც აბრუნებს გაყოფის შედეგს.
#  გამოიყენეთ try/except, რომ ZeroDivisionError-მა არ გამოიწვიოს შეცდომა.

def divide(a, b):
    try:
        print(a / b)
    except ZeroDivisionError:
        print('ZeroDivisionError')
print(divide(10, 0))
print(divide(10, 10))