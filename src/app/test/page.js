export const generateMetadata = ({searchParams}) => {
    
    return {
        title: "test page",
        openGraph:{
            title:"page for test next js"
        }
    }
}

const test = () => {
    return (
        <div className="w-full p-5 text-4xl">
            this is test
        </div>
    );
}

export default test;