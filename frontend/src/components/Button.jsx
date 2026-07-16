import { Link } from "react-router-dom";

function Button(props) {
  return (
    <Link
      to={props.url}
      className={`inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 active:scale-95 ${props.className}`}
    >
      {props.text}
    </Link>
  );
}

export default Button;