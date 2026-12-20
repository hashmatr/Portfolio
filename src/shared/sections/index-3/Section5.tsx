const stats = [
    { value: "1024-dim", label: "Embedding vectors used in project retrieval" },
    { value: "100K TPD", label: "Model API usage limit in a project" },
    { value: "3+", label: "Featured AI and full-stack projects" },
    { value: "Multimodal", label: "AI product capabilities explored" },
];

export default function Section5() {
    // Duplicate items for seamless scroll
    const duplicatedStats = [...stats, ...stats];

    return (
        <section className="sec-5-home-3">
            <div className="pt-120 pb-120 bg-neutral-900 changeless">
                <div className="d-flex align-items-center justify-content-center gap-5 scroll-move-right">
                    {duplicatedStats.map((item, index) => (
                        <div key={index} className="text-center">
                            <h1 className="fz-ds-1 fw-500 mb-0 text-white text-nowrap">{item.value}</h1>
                            <h6 className="fw-500 text-white mb-0">{item.label}</h6>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
