import { createLucideIcon } from "lucide-react";

// Pioneer's head: an astronaut-style helmet with a dark glass visor. Drawn on
// Lucide's 24x24 grid so it matches the other icons.
const PioneerIcon = createLucideIcon("Pioneer", [
    ["path", { d: "M12 2C7 2 4 6 4 11c0 5.5 4 11 8 11s8-5.5 8-11c0-5-3-9-8-9Z", key: "helmet" }],
    [
        "path",
        {
            // The second subpath cuts a glint out of the visor.
            d: "M6.7 9.3C8.2 8.4 10 8.1 12 8.1s3.8.3 5.3 1.2c.9 5-1.8 9.1-5.3 9.1S5.8 14.3 6.7 9.3ZM13.6 10.2c1 .1 1.5.3 2 .6.1 1.3-.1 2.4-.6 3.4-.2-1.6-.6-2.9-1.4-4Z",
            fill: "currentColor",
            fillRule: "evenodd",
            stroke: "none",
            key: "visor",
        },
    ],
]);

export default PioneerIcon;
