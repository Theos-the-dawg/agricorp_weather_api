import pandas as pd
import numpy as np
import json
with open("src\data\data.json", "r", encoding="utf-8") as file:
    content = file.read()
    print(content)
    content = json.loads(content)

    print(type(content))
    df = pd.DataFrame(content)
    #print(df)
    print(df['current']['temp_c'])
    