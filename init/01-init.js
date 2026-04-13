db = db.getSiblingDB('admin');

db.createUser({
    user: 'testuser',
    pwd: 'testpass',
    roles: [{ role: 'readWrite', db: 'devdb' }]
});

db = db.getSiblingDB('devdb');

db.testowa.insertMany([
    { nazwa: 'rekord 1', opis: 'Pierwszy rekord testowy', utworzono: new Date() },
    { nazwa: 'rekord 2', opis: 'Drugi rekord testowy', utworzono: new Date() },
    { nazwa: 'rekord 3', opis: 'Trzeci rekord testowy', utworzono: new Date() }
]);
