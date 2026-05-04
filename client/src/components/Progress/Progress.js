import * as React from "react";
import { styled } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import LinearProgress, { linearProgressClasses } from "@mui/material/LinearProgress";
import axios from "axios";
import config from "../../config/Apiconfig";
import { getAuthPayload } from "../../utils/auth";

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 12,
  width: "100%",
  borderRadius: 999,
  border: "1px solid rgba(255, 255, 255, 0.16)",

  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: "rgba(255, 255, 255, 0.14)",
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 999,
    background:
      theme.palette.mode === "light"
        ? "linear-gradient(90deg, #f0c75e 0%, #ffffff 100%)"
        : "#f0c75e",
  },
}));

const Progress = () => {
  const [data, setData] = React.useState(0);

  React.useEffect(() => {
    let ignore = false;

    const getValue = async () => {
      const payload = getAuthPayload();

      if (!payload?.userId || !config.baseURL) {
        return;
      }

      try {
        const response = await axios.get(`${config.baseURL}/${payload.userId}`);
        if (!ignore) {
          setData(response.data?.data?.progress?.total ?? 0);
        }
      } catch (error) {
        if (!ignore) {
          setData(0);
        }
      }
    };

    getValue();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <Stack spacing={2} sx={{ flexGrow: 1, width: "100%" }}>
      <BorderLinearProgress variant="determinate" value={data} />
    </Stack>
  );
};

export default Progress;
