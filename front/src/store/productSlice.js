import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getAllProduct,
  getProductById,
  addProduct,
  deleteProduct,
  updateProduct,
} from "../api/ProdductApi";

export const getAllProductsAction = createAsyncThunk(
  "product/getAllProducts",
  async (_, thunkAPI) => {
    try {
      const res = await getAllProduct();
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);


export const getProductByIdAction = createAsyncThunk(
  "product/getById",
  async (id, thunkAPI) => {
    try {
      const res = await getProductById(id);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);


export const addProductAction = createAsyncThunk(
  "product/add",
  async (product, thunkAPI) => {
    try {
      const res = await addProduct(product);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);


export const deleteProductAction = createAsyncThunk(
  "product/delete",
  async (id, thunkAPI) => {
    try {
      await deleteProduct(id);
      return id; 
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);


export const updateProductAction = createAsyncThunk(
  "product/update",
  async ({ id, product }, thunkAPI) => {
    try {
      const res = await updateProduct(id, product);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);




const productSlice = createSlice({
  name: "product",

  initialState: {
    products: [],
    product: {},
    isLoading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {

   
    builder.addCase(getAllProductsAction.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(getAllProductsAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.products = action.payload;
    });

    builder.addCase(getAllProductsAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });


    
    builder.addCase(getProductByIdAction.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(getProductByIdAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.product = action.payload;
    });

    builder.addCase(getProductByIdAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });


    
    builder.addCase(addProductAction.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(addProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.products.push(action.payload);
    });

    builder.addCase(addProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });


    
    builder.addCase(deleteProductAction.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(deleteProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.products = state.products.filter(
        (p) => p.id !== action.payload
      );
    });

    builder.addCase(deleteProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });


    
    builder.addCase(updateProductAction.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(updateProductAction.fulfilled, (state, action) => {
      state.isLoading = false;

      const index = state.products.findIndex(
        (p) => p.id === action.payload.id
      );

      if (index !== -1) {
        state.products[index] = action.payload;
      }

      state.product = action.payload;
    });

    builder.addCase(updateProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });

  },
});

export const productreducer = productSlice.reducer;