const express=require('express');
const app=express();
const port=3000;
app.use(express.json());
let cars=[
  { "id": 1, "brand": "Toyota", "model": "Corolla", "year": 2020, "available": true, "pricePerDay": 25000 },
  { "id": 2, "brand": "Peugeot", "model": "308", "year": 2019, "available": false, "pricePerDay": 20000 }
]
app.get('/cars',(req,res)=>{
  let filteredCars = cars;
  const { brand, model, year, available } = req.query;
  if (brand) {
    filteredCars = filteredCars.filter(car => car.brand.toLowerCase() === brand.toLowerCase());

  }
  if (model) {
    filteredCars = filteredCars.filter(car => car.model.toLowerCase() === model.toLowerCase());
  }
  if (year) {
    filteredCars = filteredCars.filter(car => car.year === parseInt(year));
  }
  if (available) {
    const isAvailable = available.toLowerCase() === 'true';
    filteredCars = filteredCars.filter(car => car.available === isAvailable);
  }
  return res.json(filteredCars);
});
app.get('/cars/:id' , (req, res) => {
  const id = parseInt(req.params.id);
  const car = cars.find(c => c.id === id);
  if (!car) {
    return res.status(404).json({ message: "voiture non trouvée" });
  }
  res.json(car);   
});
app.post('/cars',function (req,res){
   const newCar = {
    id: req.body.id,
    brand: req.body.brand,
    model: req.body.model,
    year: req.body.year,
    available: req.body.available,
    pricePerDay: req.body.pricePerDay
   };
   cars.push(newCar);
   res.send ("voiture ajoutée avec succès");
   
  });
 app.put('/cars/:id', function(req, res) {
   const id = parseInt(req.params.id);
    const carIndex = cars.findIndex(c => c.id === id);
    if (carIndex === -1) {
      return res.status(404).json({ message: "voiture non trouvée" });
    }
    cars[carIndex] = {
      id: id,
      brand: req.body.brand,
      model: req.body.model,
      year: req.body.year,
      available: req.body.available,
      pricePerDay: req.body.pricePerDay
    };
    res.send("voiture mise à jour avec succès");
  });
  app.delete('/cars/:id', function(req, res) {
    const id = parseInt(req.params.id);
    const carIndex = cars.findIndex(c => c.id === id);
    if (carIndex === -1) {
        return res.status(404).json({ message: "voiture non trouvée" });
    }
    cars.splice(carIndex, 1);  
    res.send("voiture supprimée avec succès");
});
 
app.listen(port,()=>{
    console.log(`serveur demarrer par http://localhost:${port}`);
});