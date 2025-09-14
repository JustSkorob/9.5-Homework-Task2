import Character from '../src/Character';
import Bowman from '../src/Bowman';

describe('Методы класса Character', () => {
  let character;
  let bowman;

  beforeEach(() => {
    character = new Character('Герой', 'Bowman');
    bowman = new Bowman('Лучник');
  });

  test('должен корректно создавать экземпляр Character', () => {
    expect(character.name).toBe('Герой');
    expect(character.type).toBe('Bowman');
    expect(character.health).toBe(100);
    expect(character.level).toBe(1);
  });

  test('должен выбрасывать ошибку при некорректном имени', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
    expect(() => new Character('ОченьДлинноеИмя', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
    expect(() => new Character(123, 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('должен выбрасывать ошибку при некорректном типе', () => {
    expect(() => new Character('Герой', 'Invalid')).toThrow('Тип должен быть одним из: Bowman, Swordsman, Magician, Daemon, Undead, Zombie');
  });

  test('должен корректно повышать уровень для Character', () => {
    character.attack = 25;
    character.defence = 25;
    character.levelUp();
    expect(character.level).toBe(2);
    expect(character.attack).toBe(30);
    expect(character.defence).toBe(30);
    expect(character.health).toBe(100);
  });

  test('должен выбрасывать ошибку при попытке повысить уровень мёртвого персонажа (Character)', () => {
    character.health = 0;
    expect(() => character.levelUp()).toThrow('Нельзя повысить уровень мёртвого персонажа');
  });

  test('должен корректно наносить урон для Character', () => {
    character.attack = 25;
    character.defence = 25;
    character.damage(50);
    expect(character.health).toBe(62.5);
  });

  test('здоровье не должно опускаться ниже 0 для Character', () => {
    character.attack = 25;
    character.defence = 25;
    character.damage(200);
    expect(character.health).toBe(0);
  });

  test('урон не должен применяться к мёртвому персонажу (Character)', () => {
    character.health = 0;
    character.damage(50);
    expect(character.health).toBe(0);
  });

  test('должен корректно повышать уровень для Bowman', () => {
    bowman.levelUp();
    expect(bowman.level).toBe(2);
    expect(bowman.attack).toBe(30);
    expect(bowman.defence).toBe(30);
    expect(bowman.health).toBe(100);
  });

  test('должен выбрасывать ошибку при попытке повысить уровень мёртвого персонажа (Bowman)', () => {
    bowman.health = 0;
    expect(() => bowman.levelUp()).toThrow('Нельзя повысить уровень мёртвого персонажа');
  });

  test('должен корректно наносить урон для Bowman', () => {
    bowman.damage(50);
    expect(bowman.health).toBe(62.5);
  });

  test('здоровье не должно опускаться ниже 0 для Bowman', () => {
    bowman.damage(200);
    expect(bowman.health).toBe(0);
  });

  test('урон не должен применяться к мёртвому персонажу (Bowman)', () => {
    bowman.health = 0;
    bowman.damage(50);
    expect(bowman.health).toBe(0);
  });
});
