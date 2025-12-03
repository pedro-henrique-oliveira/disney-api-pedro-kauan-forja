import s from './card.module.css'

export const Card = ({imageUrl, name}) => {
    return(
        <div className={s.cardBackground}>
            <img className={s.cardImage} src={imageUrl} alt={name} />
            <h2 className={s.cardName}>{name}</h2>
        </div>
    )
}