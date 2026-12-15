function index() {
    const info = {
        "Full Name": "Dmitriy Gagarin",
        Group: "SE-2534",
        Variant: "6",
    };
    return JSON.stringify(info);
}

module.exports = { index };
