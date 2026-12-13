export type Pet = {
  name: string;
  family: string;
  species: string;
  photo: string;
  color: string;
  breed?: string;
  date?: string;
  birth?: string;
  features?: string;
  zoom: number;
  x: number;
  y: number;
};
export const theo: Pet = {
  name: "Theo",
  family: "Pereira",
  species: "Cachorro",
  photo: "/theo.webp",
  color: "Verde",
  breed: "Sem raça definida (SRD)",
  date: "14/03/2023",
  birth: "18/01/2023 (estimativa)",
  features: "São Paulo • Pelagem caramelo",
  zoom: 1,
  x: 50,
  y: 50,
};
export const examples = [
  theo,
  ...[
    ["Mel", "Oliveira", "Cachorro", "Pequeno porte", "Rosa"],
    ["Chico", "Santos", "Gato", "Sem raça definida", "Azul"],
    ["Luna", "Costa", "Gato", "Tricolor", "Verde"],
    ["Bob", "Ferreira", "Cachorro", "Pelagem preta", "Azul"],
    ["Amora", "Silva", "Cachorro", "Resgatada", "Rosa"],
  ].map(([name, family, species, breed, color]) => ({
    name,
    family,
    species,
    breed,
    color,
    photo: "/" + name.toLowerCase() + ".webp",
    zoom: 1,
    x: 50,
    y: 50,
  })),
];
