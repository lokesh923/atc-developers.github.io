import random,math,itertools
from fractions import Fraction as Fr
def fmt(x):
    if isinstance(x,Fr):return str(x.numerator) if x.denominator==1 else f'{x.numerator}/{x.denominator}'
    if isinstance(x,float):
        return str(int(x)) if x==int(x) else f'{x:.2f}'.rstrip('0').rstrip('.')
    return str(x)
def Q(topic,text,correct,wrongs,expl,diff='Medium',pre=None):
    """correct + wrongs may be numbers/Fractions/strings; wrongs: candidate distractors, filled automatically if short."""
    c=fmt(correct);w=[]
    for x in wrongs:
        s=fmt(x)
        if s!=c and s not in w:w.append(s)
    k=1
    while len(w)<3 and isinstance(correct,(int,Fr,float)):
        for cand in (correct+k,correct-k,correct*2 if k==1 else correct+2*k):
            s=fmt(cand)
            if s!=c and s not in w and (not isinstance(correct,int) or correct>=0 or True):w.append(s)
            if len(w)>=3:break
        k+=1
    assert len(w)>=3,(text,c,w)
    return dict(topic=topic,text=text,correct=c,wrong=w[:3],expl=expl,diff=diff)
def choose(rnd,seq):return seq[rnd.randrange(len(seq))]
