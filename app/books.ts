import collection, {original} from "../content/books.md"
export {collection,original}
export type Book = {title:string; author:string; work_id?:string; edition?:string; cover?:number|null}
export const keyFor=(title:string)=>title.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')

// The renderer and the keyboard/touch targets share the same 520 × 108 layout.
export const rows = [
  {
    books: collection.slice(0,6), center:-196, upright:true,
    colors:['#fbf7ed','#284046','#26242b','#e7a32d','#fbf7ed','#161818'],
    sizes:[13,10,15,9,14,11]
  },
  {
    books:collection.slice(6,11).reverse(), center:-98, upright:false,
    colors:['#284046','#e8dfcc','#383534','#11151a','#c78c5a'],
    sizes:[11,9,10,9,12]
  },
  {
    books:collection.slice(11,16), center:98, upright:true,
    colors:['#374333','#15242a','#916043','#356581','#fbf7ed'],
    sizes:[15,11,13,10,12]
  }
].map(({books,colors,sizes,center,upright})=>{
  let cursor=upright ? center-sizes.slice(0,books.length).reduce((a,b)=>a+b,0)/2 : -38
  const row=books.map((book,i)=>{
    const height=sizes[i], width=[62,55,66,58,63,60][i]
    const x=upright ? cursor+height/2 : center+Math.sin(i*14)*2
    const y=upright ? width/2-38 : cursor+height/2
    cursor+=height+.18
    return {book,color:colors[i],x,y,width,height,upright}
  })
  return row
})
