const JobDetails = require("./models/jobDetails.models");
const { initializeDatabase } = require("./db/db.connect");
const express = require("express");
const app = express();
const cors = require("cors");

const corsOptions = {
  origin: "*",
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json());
initializeDatabase();

// create new job
async function createNewJob(newJobDetails) {
  try {
    const newJob = new JobDetails(newJobDetails);
    const saveJob = await newJob.save();
    return saveJob;
  } catch (error) {
    throw error;
  }
}
app.post("/job", async (req, res) => {
  try {
    const savedJob = await createNewJob(req.body);

    if (savedJob) {
      res
        .status(201)
        .json({ message: "Job Added Successfully", job: savedJob });
    } else {
      res.status(404).json({ error: "Event Not Found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed Add Job." });
  }
});

// Fetch all jobs
async function readAllJobs() {
  try {
    const jobs = await JobDetails.find();
    return jobs;
  } catch (error) {
    throw error;
  }
}
app.get("/job", async (req, res) => {
  try {
    const readJobs = await readAllJobs();

    if (readJobs.length > 0) {
      res.json(readJobs);
    } else {
      res.status(404).json({ error: "Jobs Not Found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to Fetch Jobs." });
  }
});

// fetch jobs by title
async function readJobsByTitle(title) {
  try {
    const readJobs = await JobDetails.find({
      jobTitle: {
        $regex: title,
        $options: "i",
      },
    });
    return readJobs;
  } catch (error) {
    throw error;
  }
}
app.get("/job/title/:title", async (req, res) => {
  try {
    const { title } = req.params;
    const readJobs = await readJobsByTitle(title);

    if (readJobs.length !== 0) {
      res.json(readJobs);
    } else {
      res.status(404).json({ error: "Jobs Not Found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to Fetch Jobs." });
  }
});

// fetch job by id
async function readJobById(jobId) {
  try {
    const readJob = await JobDetails.findById(jobId);
    return readJob;
  } catch (error) {
    throw error;
  }
}
app.get("/job/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const readJob = await readJobById(id);

    if (readJob) {
      res.json(readJob);
    } else {
      res.status(404).json({ error: "Job Not Found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to Fetch Job." });
  }
});

// delete job by id
async function deleteJobById(jobId) {
  try {
    const deleteJob = await JobDetails.findByIdAndDelete(jobId);
    return deleteJob;
  } catch (error) {
    throw error;
  }
}
app.delete("/job/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "Job ID is Required." });
    }

    const deletedJob = await deleteJobById(id);

    if (deletedJob) {
      res
        .status(200)
        .json({ message: "Job Deleted Successfully.", job: deletedJob });
    } else {
      res.status(404).json({ error: "Job Not Found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to Delete Job." });
  }
});

const PORT = 6000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
