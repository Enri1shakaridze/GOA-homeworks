# შეასრულეთ პითონით:

# 1) https://www.codewars.com/kata/56a75b91688b49ad94000015/train/python

# 2) https://www.codewars.com/kata/581a825154f4dba286000014/train/python

# 3) https://www.codewars.com/kata/5a81b78d4a6b344638000183/train/python
def conjugate(verb):
    res = []
    res2 = []
    verbres = verb[:-2]
    if verb.endswith('ar'):
        res2 = ['o', 'as', 'a', 'amos', 'ais', 'an']
    elif verb.endswith('er'):
        res2 = ['o', 'es', 'e', 'emos', 'eis', 'en']
    else:
        res2 = ['o', 'es', 'e', 'imos', 'is', 'en']
    for i in range(len(res2)):
        res.append(verbres+res2[i])
    return {f"{verb}": res}