const mongoose = require('mongoose');

//Conectar a MongoDB
mongoose.connect('mongodb+srv://Grupo-04:grupo04@cursadanodejs.ls9ii.mongodb.net/Node-js', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('Conexion exitosa a MongoDB'))
.catch((error) => console.error('Error al conectar a MongoDB:', error));

//Definir el esquema
const superHeroSchema = new mongoose.Schema({
    nombreSuperHeroe: { type: String, required: true },
    nombreReal: { type: String, required: true},
    edad: { type: Number, min: 0},
    planetaOrigen: { type: String, default: 'Desconocido' },
    debilidad: String,
    poderes: [Array],
    aliados: [Array],
    enemigos: [Array],
    createdAt: { type: Date, default: Date.now },
    creador: String,
}, { collection: "Grupo-04" });

const SuperHero = mongoose.model('SuperHero', superHeroSchema);

//Metodos CRUD:
//Insertar (create)

async function insertSuperHero() {
    try{
        const hero = new SuperHero({
            nombreSuperHeroe: 'Spiderman',
            nombreReal: 'Peter Parker',
            edad: 25,
            planetaOrigen: 'Tierra',
            debilidad: 'Radioactiva',
            poderes: ['Trepar paredes', 'Sentido aracnido', 'Superfuerza', 'Agilidad'],
            aliados: ['Ironman'],
            enemigos: ['Duende verde'],
            creador: 'Martin'
        });
        await hero.save();
        console.log('Superheroe insertado:', hero);
    } catch (error) {
        console.error('Error al insertar SuperHeroe:', error.message);
    }
    
}
    
insertSuperHero();

//Actualizar (Update)

async function updateSuperHero(nombreSuperHeroe) {
    try {
        const result = await SuperHero.updateOne(
            { nombreSuperHeroe: nombreSuperHeroe },
            { $set: { edad: 26 } }
        );
        console.log('Resultado de la actualizacion:', result);
    } catch (error) {
        console.error('Error al actualizar SuperHeroe:', error.message);
    }
}
    
updateSuperHero('Spiderman');

//Eliminar (delete)

async function deleteSuperHero(nombreSuperHeroe) {
    try {
        const result = await SuperHero.deleteOne({ nombreSuperHeroe: nombreSuperHeroe });
        console.log('Superheroe eliminado:', result);
    } catch (error) {
        console.error('Error al eliminar SuperHeroe', error.message);
    }
}
    
deleteSuperHero('Spiderman');

//Buscar (Read)

async function findSuperHeroes() {
    try {
        const heroes = await SuperHero.find({ planetaOrigen: 'Tierra' });
        console.log('Superheroe encontrados:', heroes);
    } catch (error) {
        console.error('Error al buscar SuperHeroes:', error.message);
    }
}
    
findSuperHeroes();


