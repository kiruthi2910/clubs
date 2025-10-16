const { MongoClient, GridFSBucket } = require("mongodb");
const fs = require("fs");

const uri = "mongodb+srv://muthukumari:muthukumari@cluster0.uro5dab.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(uri);

async function run() {
    try {
        await client.connect();
        const db = client.db("mydb");
        const bucket = new GridFSBucket(db, { bucketName: "txtFiles" });

        // Upload file
        const uploadStream = bucket.openUploadStream("wt 091.txt");
        fs.createReadStream("wt 091.txt").pipe(uploadStream)
            .on("error", (err) => console.error("Upload Error:", err))
            .on("finish", async () => {
                console.log("File uploaded successfully!");

                // Retrieve file
                const downloadStream = bucket.openDownloadStreamByName("wt 091.txt");
                const writeStream = fs.createWriteStream("downloaded_example.txt");
                downloadStream.pipe(writeStream)
                    .on("error", (err) => console.error("Download Error:", err))
                    .on("finish", () => console.log("File downloaded successfully as downloaded_example.txt"));
            });
    } catch (err) {
        console.error(err);
    }
}

run();
