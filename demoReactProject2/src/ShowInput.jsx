import { useHello } from './context.jsx';

function ShowInput() {
    const { user } = useHello();

    return (
        <>
            <h3>hello {user}</h3>
        </>
    );
}

export default ShowInput;