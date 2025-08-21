const recordService = require('../service/record');

class RecordController {

    async getRecords(req, res) {
        try {
            const delay = parseInt(req.query.delay) || process.env.API_DELAY_MS;

            setTimeout(async () => {
                const records = await recordService.getRecordsForUser(req.user);

               return res.json({
                    status: 200, success: true,
                    message: "Records fetched successfully", data: records
                });
            }, delay);

        } catch (error) {
            console.log("Error@GetRecords", error);
            return res.status(500).json({
                status: 500, success: false,
                message: "Something went wrong", error: error
            });
        }
    }
}

module.exports = new RecordController();
