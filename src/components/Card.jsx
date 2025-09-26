
export default function Card(props) {
  return (
      <div className="relative flex flex-col">
        <img src={props.image} alt="imagen" className="w-30 md:w-42 h-42 md:h-58 object-cover"/>
        <p className="text-xs font-bold font-[grotesk]">{props.name}</p>
        <div className="flex absolute left-12 md:left-15 top-18 md:top-27">
          <p className="rotate-90 w-40 md:w-58 text-start font-[serif] text-xs">{props.role}</p>
        </div>
      </div>
  )
}
