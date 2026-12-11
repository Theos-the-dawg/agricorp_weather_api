import pandas as pd
import numpy as np
import json
from pathlib import Path

files = Path("C:\Users\motheo\Documents\agricorp_weather_api\src\data\data.json")

with open(files, "r", encoding="utf-8") as file:
    content = file.read()
    print(content)
    content = json.loads(content)

    print(type(content))
    df = pd.DataFrame(content)
    #print(df)
    print(df['current']['temp_c'])

