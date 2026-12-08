# 1) https://www.codewars.com/kata/5729fa716c7d26dc84000040/train/python
def list_lower_case(lst):
    res = []
    alpha = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
    for i in lst:
        if type(i) == str and len(i) > 0:
            res2 = []
            for x in i:
                if x.lower() in alpha:
                    res2.append(x.lower())
                else:
                    res2.append(x)
            res.append(''.join(res2))
        else:
            res.append(i)
    return res
# 2) https://www.codewars.com/kata/582c42e0f000e54a7d000086/train/python

def danspower(n, p):
    res = n ** p
    if res % 2 == 0:
        return res
    return round(res,-1)