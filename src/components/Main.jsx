import Card from "./Card"

const datosCards = [
    { id:1, image: "/images/photo1.png", name: "Bill Mahoney", role: "PRODUCT OWNER" },
    { id:2, image: "/images/photo2.png", name: "Saba Cabrera", role: "ART DIRECTOR" },
    { id:3, image: "/images/photo3.png", name: "Shae Le", role: "TEACH LEAD" },
    { id:4, image: "/images/photo4.png", name: "Skylah Lu", role: "UX DESIGNER" },
    { id:5, image: "/images/photo5.png", name: "Griff Richards", role: "DEVELOPER" },
    { id:6, image: "/images/photo6.png", name: "Stan John", role: "DEVELOPER" }
]

const grupo1 = [1, 3, 5];
const grupo2 =[2, 4, 6];
const filtrados1 = datosCards.filter(persona => grupo1.includes(persona.id));
const filtrados2 = datosCards.filter(persona => grupo2.includes(persona.id));

const grupoMd1 = [1,4];
const grupoMd2 = [2,5];
const grupoMd3 = [3,6];
const filtradosMd1 = datosCards.filter(persona => grupoMd1.includes(persona.id));
const filtradosMd2 = datosCards.filter(persona => grupoMd2.includes(persona.id));
const filtradosMd3 = datosCards.filter(persona => grupoMd3.includes(persona.id));


export default function Main () {
    return(
      <>
      <div className="md:hidden flex-1 grid grid-cols-2 gap-6 w-80 m-auto">
                <div className=" h-full flex flex-col gap-10 pb-12">
                    {filtrados1.map((persona) => (
                  <Card key={persona.id} name ={persona.name} image = {persona.image} role={persona.role} />
                ))}
                </div>
                <div className=" h-full flex flex-col gap-10 pt-12">
                    {filtrados2.map((persona) => (
                  <Card key={persona.id} name ={persona.name} image = {persona.image} role={persona.role} />
                ))}
                </div>
      </div>
      <div className="hidden md:grid flex-1 grid-cols-3 gap-6 w-170 m-auto">
                <div className="h-full flex flex-col gap-10 pb-12">
                    {filtradosMd1.map((persona) => (
                  <Card key={persona.id} name ={persona.name} image = {persona.image} role={persona.role} />
                ))}
                </div>
                <div className=" h-full flex flex-col gap-10 pt-12">
                    {filtradosMd2.map((persona) => (
                  <Card key={persona.id} name ={persona.name} image = {persona.image} role={persona.role} />
                ))}
                </div>
                <div className=" h-full flex flex-col gap-10 pb-12">
                    {filtradosMd3.map((persona) => (
                  <Card key={persona.id} name ={persona.name} image = {persona.image} role={persona.role} />
                ))}
                </div>
      </div> 
      
      
      </>
    )     
}