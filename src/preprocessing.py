
from pathlib import Path
import pandas as pd


BASE_DIR = Path(__file__).resolve().parent.parent

RAW_FILE = BASE_DIR / "data" / "raw" / "listings.csv.gz"
PROCESSED_DIR = BASE_DIR / "data" / "processed"

PROCESSED_DIR.mkdir(parents=True, exist_ok=True)


def load_data():
    """Load the original Airbnb listings dataset."""

    if not RAW_FILE.exists():
        raise FileNotFoundError(
            f"Dataset not found: {RAW_FILE}"
        )

    return pd.read_csv(RAW_FILE, compression="gzip")


def clean_data(df):
    """Clean important columns used in the project."""

    df = df.copy()

    if "price" in df.columns:
        df["price"] = (
            df["price"]
            .astype(str)
            .str.replace("$", "", regex=False)
            .str.replace(",", "", regex=False)
        )
        df["price"] = pd.to_numeric(
            df["price"], errors="coerce"
        )

    if "host_is_superhost" in df.columns:
        df["host_is_superhost"] = (
            df["host_is_superhost"]
            .map({"t": 1, "f": 0})
        )

    df = df.drop_duplicates()

    return df


def save_data(df):
    """Save cleaned listings to processed folder."""

    output_file = PROCESSED_DIR / "cleaned_listings.csv"

    df.to_csv(output_file, index=False)

    print(f"Cleaned dataset saved: {output_file}")


def main():
    df = load_data()

    print("Original dataset shape:", df.shape)

    cleaned_df = clean_data(df)

    print("Cleaned dataset shape:", cleaned_df.shape)

    save_data(cleaned_df)


if __name__ == "__main__":
    main()
