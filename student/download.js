const { MongoClient, GridFSBucket } = require("mongodb");
const fs = require("fs");

const uri = "mongodb+srv://muthukumari:muthukumari@cluster0.uro5dab.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(uri);

async function downloadFile() {
    try {
        await client.connect();
        const db = client.db("mydb");
        const bucket = new GridFSBucket(db, { bucketName: "txtFiles" });

        const downloadStream = bucket.openDownloadStreamByName("wt 091.txt");
        downloadStream.pipe(fs.createWriteStream("downloaded_example.txt"))
            .on("finish", () => console.log("File downloaded successfully!"))
            .on("error", (err) => console.error("Download Error:", err));
    } finally {
        // optional: client.close();
    }
}

downloadFile();
