print('welcome')
num = 10
data = int(input('Enter a number: '))
try:
    if num != data:
        raise ValueError('The number is not equal to 10')
except ValueError as e:
    print(e)
