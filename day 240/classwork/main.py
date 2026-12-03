#  1) https://www.codewars.com/kata/52449b062fb80683ec000024/train/python
def generate_hashtag(s):
    s = s.split(' ')
    res = []
    for i in s:
        res.append(i.capitalize())
    res = '#'+''.join(res)
    if res == '#':
        return False
    elif len(res) >140:
        return False
    else:
        0
    return res
# 2) https://www.codewars.com/kata/5410c0e6a0e736cf5b000e69/train/python
def hamming(a,b):
    res = 0
    for i in range(len(a)):
        if a[i] != b[i]:
            res+=1
    return res