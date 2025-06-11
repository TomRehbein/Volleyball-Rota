// instat of using children, I should use a data object with all infos about all children
const AnimationField = ({ children, width = 600, height = 600 }) => {
    return (
        <div className='animation-field' style={{
            width: `${width}px`,
            height: `${height}px`,
        }}
        >
            <div className='animation-field-line' style={{
                top: `${height / 3}px`
            }}
            ></div>
            {children}
        </div>
    )
}

export default AnimationField;