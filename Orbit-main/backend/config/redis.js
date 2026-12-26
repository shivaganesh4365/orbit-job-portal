const redis = {
    get: async () => null,
    set: async () => "OK",
    keys: async () => [],
    del: async () => 0,
    incr: async () => 1,
    expire: async () => 1,
    on: () => {},
};

export default redis;
