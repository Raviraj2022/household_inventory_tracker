// redux/slices/itemSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "@/lib/axiosInstance";

export const fetchItems = createAsyncThunk(
  "items/fetch",
  async (_, thunkAPI) => {
    try {
        // console.log(API)
      const res = await API.get("/items"); // 👈 backend API
      // console.log(res)
      return res.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response.data.msg);
    }
  }
);

export const createItem = createAsyncThunk(
  "items/create",
  async (data: any, thunkAPI) => {
    try {
      const res = await API.post("/items", data);
      return res.data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.msg || "Failed to create item"
      );
    }
  }
);

const itemSlice = createSlice({
  name: "items",
  initialState: {
    items: [],
    loading: false,
    error: null,
    filter: "all",       // ✅ add
    sort: "expiry"       // ✅ add
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSort: (state, action) => {
      state.sort = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchItems.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createItem.fulfilled, (state, action:any) => {
  state.items.unshift(action.payload); // 👈 instant UI update
});
  },
  

});

export default itemSlice.reducer;
export const { setFilter, setSort } = itemSlice.actions;