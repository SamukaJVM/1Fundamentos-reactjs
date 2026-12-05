import MyComponent from "./MyComponent";

{/* Comentário no arquivo de estilo */ }

const FirstComponent = () => {
    // Um comentário no componente

    return (
        <div>
            {/* Comentário no JSX */}
            <h1>Meu primeiro componente</h1>
            <p className="text">Testando alguma classe</p>
            {/* <p class="text">Testando alguma classe</p> Necessário className o JSX do React */}
            <MyComponent />
        </div>
    );
};

export default FirstComponent;