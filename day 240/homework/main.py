# https://www.codewars.com/kata/534ffb35edb1241eda0015fe/train/python
def score_hand(cards):
    res = 0
    counts = cards.count("A")

    for i in cards:
        if i == 'A':
            res += 11
        elif i in ['J', 'Q', 'K']:
            res += 10
        else:
            res += int(i)

    while res > 21 and counts > 0:
        res -= 10
        counts -= 1

    return res