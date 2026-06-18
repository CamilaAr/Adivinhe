import styles from './styles.module.css';

import { Letter } from '../Letter';

export type LettersUsedProps = {
    value: string;
    correct: boolean;
}

type Props = {
    data: LettersUsedProps[];
}

export function LettersUsed({ data }: Props) {
    return (
        <div className={styles['lettersUsed']}>
            <h5>Letras utilizadas</h5>
            <div>
                {data.map((item) => (
                    <Letter key={item.value} value={item.value}
                    size='small'
                    color={item.correct ? 'correct' : 'wrong'} />
                ))}
            </div>
        </div>
    )
}