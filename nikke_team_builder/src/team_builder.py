import random

class TeamBuilder:
    def __init__(self, characters):
        self.characters = characters

    def select_team(self):
        # Define roles
        roles = ['DPS', 'Tank', 'Healer', 'Support', 'Burst']
        team = []

        for role in roles:
            candidates = self.get_candidates_for_role(role)
            if candidates:
                selected = random.choice(candidates)
                team.append((role, selected))
            else:
                # If no candidates, pick random
                if self.characters:
                    selected = random.choice(self.characters)
                    team.append((role, selected))

        return team

    def get_candidates_for_role(self, role):
        candidates = []
        for char in self.characters:
            if role == 'DPS':
                if char.class_type in ['Attacker', 'Supporter'] and char.stats['atk'] > 5000:
                    candidates.append(char)
            elif role == 'Tank':
                if char.class_type == 'Defender' and char.stats['def'] > 3000:
                    candidates.append(char)
            elif role == 'Healer':
                # Assume healers have healing skills, but since no specific, perhaps supporters with high hp
                if char.class_type == 'Supporter' and char.stats['hp'] > 10000:
                    candidates.append(char)
            elif role == 'Support':
                if char.class_type == 'Supporter':
                    candidates.append(char)
            elif role == 'Burst':
                if char.burst_type in ['II', 'III']:
                    candidates.append(char)
        return candidates
