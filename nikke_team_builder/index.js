const fs = require('fs');

class Character {
    constructor(data) {
        this.name = data.name;
        this.rarity = data.rarity;
        this.classType = data.class;
        this.weapon = data.weapon;
        this.element = data.element;
        this.burstType = data.burst_type;
        this.manufacturer = data.manufacturer;
        this.stats = data.stats;
        this.skills = data.skills;
        this.skillInvestments = data.skill_investments;
    }

    toString() {
        return `${this.name} (${this.rarity} ${this.classType}) - ATK: ${this.stats.atk}, HP: ${this.stats.hp}, DEF: ${this.stats.def}`;
    }
}

class TeamBuilder {
    constructor(characters) {
        this.characters = characters;
    }

    selectTeam() {
        const roles = ['DPS', 'Tank', 'Healer', 'Support', 'Burst'];
        const team = [];

        for (const role of roles) {
            const candidates = this.getCandidatesForRole(role);
            let selected;
            if (candidates.length > 0) {
                selected = candidates[Math.floor(Math.random() * candidates.length)];
            } else {
                selected = this.characters[Math.floor(Math.random() * this.characters.length)];
            }
            team.push({ role, character: selected });
        }

        return team;
    }

    getCandidatesForRole(role) {
        const candidates = [];
        for (const char of this.characters) {
            if (role === 'DPS') {
                if ((char.classType === 'Attacker' || char.classType === 'Supporter') && char.stats.atk > 5000) {
                    candidates.push(char);
                }
            } else if (role === 'Tank') {
                if (char.classType === 'Defender' && char.stats.def > 3000) {
                    candidates.push(char);
                }
            } else if (role === 'Healer') {
                if (char.classType === 'Supporter' && char.stats.hp > 10000) {
                    candidates.push(char);
                }
            } else if (role === 'Support') {
                if (char.classType === 'Supporter') {
                    candidates.push(char);
                }
            } else if (role === 'Burst') {
                if (char.burstType === 'II' || char.burstType === 'III') {
                    candidates.push(char);
                }
            }
        }
        return candidates;
    }
}

function loadCharacters(filePath) {
    const data = fs.readFileSync(filePath, 'utf8');
    const json = JSON.parse(data);
    return json.map(item => new Character(item));
}

function main() {
    const characters = loadCharacters('nikke_team_builder/data/nikke_characters.json');
    const builder = new TeamBuilder(characters);
    const team = builder.selectTeam();
    console.log('Suggested Team:');
    for (const { role, character } of team) {
        console.log(`${role}: ${character}`);
    }
}

main();
