const express= require ("express");
const app = express ();
const PORT= 2456
//Creacion Usuario---------------------------------------------------
const credencialesCorrectas =
{
    Usuario: "Kevin123"
}
function validarUsuario (a)

{if (a===credencialesCorrectas.Usuario)
    { return "Usuario Correcto"  }
    else{ return "Usuario Incorrecto" }};


app.use(express.json());


app.post("/Usuario",(req,res)=>{
    const {Usuario} =req.body;
    const resultado = validarUsuario(Usuario)
    res.json({resultado})});
// Validacion usuario-------------------------------------------------------
const usuariosExistentes = ["Kevin", "David", "Mechas", "Diseñador", "Andres", "Cristian", "Ruta"]

function existencia (a,b) {
    if (a.includes(b)){
        return "Usuario Existente"
    }else {
        return "Usuario no registrado" }
}

app.get ("/Registro/:nombre", (req,res)=>{
    const nombre= req.params.nombre;
    const existenciaUsuario = existencia (usuariosExistentes,nombre)
    res.json ({existenciaUsuario})
})
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);});