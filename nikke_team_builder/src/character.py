class Character:
    def __init__(self, data):
        self.name = data['name']
        self.rarity = data['rarity']
        self.class_type = data['class']
        self.weapon = data['weapon']
        self.element = data['element']
        self.burst_type = data['burst_type']
        self.manufacturer = data['manufacturer']
        self.stats = data['stats']
        self.skills = data['skills']
        self.skill_investments = data['skill_investments']

    def __str__(self):
        return f"{self.name} ({self.rarity} {self.class_type}) - ATK: {self.stats['atk']}, HP: {self.stats['hp']}, DEF: {self.stats['def']}"
