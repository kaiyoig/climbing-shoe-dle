## Project Overview

Wordle but like climbing shoes (so more like stuff like genshindle)

Guess a shoe, then the following information is given to you:

Image of shoe guessed (bg = green if right, red otherwise), with name underneath
Shoe brand (exact match)
Rubber compound (exact match)
Asymmetry (higher or lower) (either low, moderate, or high)
Downturn (higher or lower) (either flat, moderate, or aggressive)
Year of release (higher or lower)
Price (higher or lower)

Lowkey collecting this information will be a pretty difficult part of the project, I don't think I can just scrape it easily tbh

## Features to work on

# Basic Functionality
- Maybe only a small set of shoes for now
- Some kind of autocorrect? or maybe it can be a drop down menu instead like the genshindle to make things easier

## design stuff

Frontend - leave it to claude
- Basically model it after the genshindle website, i think that looks fine

Backend todo
- Game instance 
- Make makeshift list of climbing shoes as a json
- Checking the shoe guessed and all its properties, against the correct shoe, then returning the feedback
