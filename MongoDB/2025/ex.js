const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mydb', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('MongoDB connected')).
catch(err => console.error(err));

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});

const User = mongoose.model('User', userSchema);

async function run(){
    await User.create({ name: 'Amulya', email: 'amulyahs2003@gmail.com', age: 22});

    const users = await User.find();
    console.log("111",users);

    await User.updateOne({ name: 'Amulya'}, { age: 25});
    const users2 = await User.find();
console.log("22",users2);
    await User.deleteOne({ name: 'Amulya'});

    mongoose.connection.close();
}

run();
