# 1) https://www.codewars.com/kata/58b8c94b7df3f116eb00005b/train/python
def reverse_letter(st):
    res = ''
    for i in st:
        if i.isalpha():
            res+=i
    return res[::-1]