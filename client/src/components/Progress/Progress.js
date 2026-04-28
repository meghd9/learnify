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
  border: "1px solid rgba(31, 111, 120, 0.18)",

  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[theme.palette.mode === "light" ? 200 : 800],
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 999,
    background:
      theme.palette.mode === "light"
        ? "linear-gradient(90deg, #1f6f78 0%, #5fa58d 100%)"
        : "#5fa58d",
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
