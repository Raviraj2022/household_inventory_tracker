// store/slices/householdSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "@/lib/axiosInstance";

export const createHousehold = createAsyncThunk(
  "household/create",
  async (data) => {
    const res = await API.post("/house-hold/create", data);
    return res.data;
  }
);

export const joinHousehold = createAsyncThunk(
  "household/join",
  async (data) => {
    const res = await API.post("/house-hold/join", data);
    return res.data;
  }
);

export const memberHousehold = createAsyncThunk(
  "household/members",
  async () => {
    const res = await API.get("/house-hold/members");
    return res.data;
  }
);

export const leaveHousehold = createAsyncThunk(
  "household/leave",
  async () => {
    await API.post("/house-hold/leave");
  }
);

const slice = createSlice({
  name: "household",
  initialState: {
    loading: false,
    success: false,
    error: null as string | null,
    message: null as string | null
  },
  reducers: {
    clearMessage: (state) => {
      state.message = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder

      // CREATE
      .addCase(createHousehold.pending, (state) => {
        state.loading = true;
      })
      .addCase(createHousehold.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload?.msg || "Household created";
      })
      .addCase(createHousehold.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error creating household";
      })

      // JOIN
      .addCase(joinHousehold.fulfilled, (state, action) => {
        state.message = action.payload?.msg || "Joined successfully";
      })
      .addCase(joinHousehold.rejected, (state, action) => {
        state.error = action.error.message || "Join failed";
      })

      // MEMBERS
      .addCase(memberHousehold.fulfilled, (state, action) => {
        state.message = action.payload?.msg || "Members fetched";
      })

      // LEAVE
      .addCase(leaveHousehold.fulfilled, (state) => {
        state.message = "Left household";
      });
  }
});

export const { clearMessage } = slice.actions;
export default slice.reducer;
// export default slice.reducer;