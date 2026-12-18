async function main() {

    const token = process.env.TEST_CLIENT_TOKEN;

    const applicationA = process.argv[2];

    const applicationB = process.argv[3];

    if (!token || !applicationA || !applicationB) {

        throw new Error(
            "CLIENT token and two application IDs are required"
        );

    }

    if (applicationA === applicationB) {

        throw new Error(
            "Application IDs must be different"
        );

    }

    async function selectCandidate(id: string) {

        const response = await fetch(

            `http://localhost:4000/api/v1/client/applications/${id}/status`,

            {
                method: "PATCH",

                headers: {

                    "Content-Type": "application/json",

                    Authorization: `Bearer ${token}`

                },

                body: JSON.stringify({

                    status: "SELECTED"

                })

            }

        );

        return {

            applicationId: id,

            statusCode: response.status,

            response: await response.json()

        };

    }

    const results = await Promise.all([

        selectCandidate(applicationA),

        selectCandidate(applicationB)

    ]);

    console.log(
        JSON.stringify(results, null, 2)
    );

    const successful = results.filter(
        result => result.statusCode === 200
    ).length;

    const conflicts = results.filter(
        result => result.statusCode === 409
    ).length;

    if (successful === 1 && conflicts === 1) {

        console.log("Concurrency response test PASSED");

    } else {

        console.error("Concurrency response test FAILED");

        process.exitCode = 1;

    }

}

try {

    await main();

} catch (error) {

    console.error(error);

    process.exitCode = 1;

}