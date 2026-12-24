import peopleData from "../People/people.json";
import { pubData, PubType } from "../Publication/pub";
import rawData from "./project_data.json";

export interface MemberType {
  name: string,
  imgSrc: string,
  web: string,
  area: string
}

export interface ProjectProps {
  title: string;
  description: string;
  publications: PubType[];
  imgSrc: string;
  imgs: string[];
  members: MemberType[];
  codes: string[];
}

const keyValuePubsId: number[] = [
  2,3,4,5,28,37,58,59,60,63
];

const keyValuePublications = keyValuePubsId.map((id) => {
  return pubData.filter((pub) => pub.id === id)[0];
});


const graphPubsId: number[] = [
  0,1,6,7,8,9,11,12,13,14,17,18,19,20,
  22,24,25,27,29,31,32,35,36,38,40,42,43,
  44,45,47,48,49,50,53,54,56,59,61,62,64,65,66,67
];

// deep copy
const graphPublications = graphPubsId.map((id) => {
  const pub = pubData.find((p) => p.id === id)!;
  return structuredClone(pub);
});

// modify the label of Aster
graphPublications.find((pub) => pub.id === 59)!.subKeywords = ["Graph System"];

const allPeople = peopleData.phds.map((person) => {
  return {
    key: person.name.toLowerCase().split(" ").join(""),
    name: person.name,
    imgSrc: person.img ? person.img : "",
    web: person.web,
    area: person.area
  };
}).concat(peopleData.postdocs.map((person) => {
  return {
    key: person.name.toLowerCase().split(" ").join(""),
    name: person.name,
    imgSrc: person.img ? person.img : "",
    web: person.web,
    area: person.area
  };
}));


export const dataSystemMembers = allPeople.filter((person) => person.area === "Data Systems");
export const graphSystemMembers = allPeople.filter((person) => person.area === "Graph Algorithm");

export const keyValueProject: ProjectProps = {
  title: "Autonomous Key-Value Storage System",
  description: rawData[0].description,
  imgSrc: rawData[0].img,
  publications: keyValuePublications,
  imgs: [
    "key-value.png",
    "oasis.png",
  ],
  members: dataSystemMembers,
  codes: keyValuePublications.filter((pub) => pub.code.length > 0).map((pub) => pub.code)
};

keyValueProject.codes.push("https://github.com/NTU-Siqiang-Group/LSM-Vec")
keyValueProject.codes.push("https://volatill.github.io/lsm-vec-site/")

export const graphProject: ProjectProps = {
  title: "Graph Data Analytics, Mining and Learning",
  description: rawData[1].description,
  imgSrc: rawData[1].img,
  publications: graphPublications,
  imgs: [
    "graph.png",
    "bird.png",
  ],
  members: graphSystemMembers,
  codes: graphPublications.filter((pub) => pub.code.length > 0).map((pub) => pub.code)
};

