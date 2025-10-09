import json
from src.character import Character
from src.team_builder import TeamBuilder

def load_characters(file_path):
    with open(file_path, 'r') as f:
        data = json.load(f)
    return [Character(item) for item in data]

def main():
    characters = load_characters('data/nikke_characters.json')
    builder = TeamBuilder(characters)
    team = builder.select_team()
    print("Suggested Team:")
    for role, char in team:
        print(f"{role}: {char}")

if __name__ == '__main__':
    main()
