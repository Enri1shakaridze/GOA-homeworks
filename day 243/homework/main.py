# შეასრულეთ პითონით:

# 1) https://www.codewars.com/kata/56a75b91688b49ad94000015/train/python
def abundant_number(num):
    res = 0
    for i in range(1, num):
        if num % i == 0:
            res+=i
    print(num)
    print(res)
    return True if num < res else False
# 2) https://www.codewars.com/kata/581a825154f4dba286000014/train/python
def battle_outcome(attacker, defender):
    attacker = sorted(attacker)[::-1]
    defender = sorted(defender)[::-1]
    res1 = 0
    res2 = 0
    for i in range(min(len(attacker), len(defender))):
        if attacker[i] > defender[i]:
            res1+=1
        else:
            res2+=1
    return (res2, res1)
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