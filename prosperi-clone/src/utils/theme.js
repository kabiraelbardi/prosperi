const { extendTheme } = require("@chakra-ui/react");


export const colors = {
    primary: "#2F4858",
    orange: "#F5B51B",
    light: "#FFF8EC",
}

const theme = extendTheme({
    fonts: {
        heading: `'Cairo', sans-serif`,
        body: `'Cairo', sans-serif`,
    }
})

export default theme;