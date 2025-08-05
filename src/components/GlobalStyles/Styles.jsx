import { css, Global } from '@emotion/react'

const styles = css`
* {
    font-family: 'Montserrat', sans-serif;
    margin: 0;
    padding: 0;
}
`

export const Styles = () => {
    return (<Global styles={styles} />)
}