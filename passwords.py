import string
import secrets
def generate_password(length,use_upper,use_lower,use_digits,use_symbols):
    pool=""
    chars=[]
    if use_upper:
        pool+=string.ascii_uppercase
        chars.append(secrets.choice(string.ascii_uppercase))
    if use_lower:
        pool+=string.ascii_lowercase
        chars.append(secrets.choice(string.ascii_lowercase))
    if use_digits:
        pool+=string.digits
        chars.append(secrets.choice(string.digits))
    if use_symbols:
        pool+=string.punctuation
        chars.append(secrets.choice(string.punctuation))
    
    if pool=="":
        raise ValueError("Select at least one character type. ")
    
    if length<len(chars):
        raise ValueError("Length is too short for the selected types.")
    
    while len(chars)<length:
        chars.append(secrets.choice(pool))

    secrets.SystemRandom().shuffle(chars)
    return "".join(chars)
 
if __name__=="__main__":
    print(generate_password(4,True,True,True,True))
