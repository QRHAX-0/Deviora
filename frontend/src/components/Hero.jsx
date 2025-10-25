
const Hero = ({ title = "Empower Your Dev Journey", subTitle = "Your next big opportunity starts here" }) => {
    return (
        <>
            <section className="bg-primary py-20 mb-4">
                <div
                    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center"
                >
                    <div className="text-center">
                        <h1
                            className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl"
                        >
                            {title}
                        </h1>
                        <p className="my-4 text-xl text-secondary">
                            {subTitle}
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero