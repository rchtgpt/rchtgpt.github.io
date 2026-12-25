declare module "*/books.md" {
  const books: import("./books").Book[]
  export default books
  export const original: boolean
}
declare module "*/site.md" {
  const site: Record<"title"|"description"|"owner"|"logo"|"projectsNav"|"aboutNav"|"booksNav"|"back"|"copyright",string> & {socials:{name:string;url:string}[]}
  export default site
}
declare module "*/home.md" {
  const home: Record<"location"|"greeting"|"name"|"intro"|"current"|"scroll",string>
  export default home
}
declare module "*/projects.md" {
  const data:{label:string;heading:string;projects:{
    slug:string; name:string; date:string; category:string; tools:string; description:string
    image:string; alt?:string; background?:string; gallery:{image:string;alt?:string}[]
    video?:string; poster?:string; captions?:string; youtube?:string
    story:string; process:string; note?:string; url?:string; extra?:string
  }[]}
  export default data
}
declare module "*/about.md" {
  const about:{label:string;heading:string;body:string;photos:{image:string;alt:string;position?:string}[]}
  export default about
}
declare module "*/bookshelf.md" {
  const shelf: Record<"label"|"heading"|"invite"|"visitors"|"dialog"|"prompt"|"placeholder"|"privacy",string>
  export default shelf
}
