# შეასრულეთ პითონით:

# 1) https://www.codewars.com/kata/5aefd0a686d075d5f3000091/train/python
def cooking_time(needed_power, minutes, seconds, power):
    alsec = minutes * 60 + seconds
    needed_power = int(needed_power.split('W')[0])
    power = int(power.split('W')[0])
    s = needed_power / power
    mn = int(s * alsec / 60)
    h = int((s*alsec/60 - mn) * 60 + 0.999)
    if h == 60:
        mn+=1
        h=0
    
    return f"{mn} minutes {h} seconds"
# 2) https://www.codewars.com/kata/5c556845d7e0334c74698706/train/python