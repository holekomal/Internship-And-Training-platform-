import './ServicesCard.css';

export const ServiceCard = (props) => {
  return (
    <div className="servcard module">
      <div className="img">
        <img src={props.image} alt={props.header} />
      </div>
      <div className="serv-name">{props.header}</div>
    </div>
  );
};