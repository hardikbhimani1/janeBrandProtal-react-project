import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  Typography,
} from "@mui/material"
import { Box } from "@mui/system"
import Category from "../../../core/models/Category"

type CategoriesSectionProps = {
  categories: Category[]
  handleCategorySelected(brand: Category): void
}

function CategoriesSection(props: CategoriesSectionProps) {
  const { categories } = props

  const renderTotalSelectedCategories = () => {
    return categories.filter((c: Category) => c.isSelected == true).length ===
      categories.length
      ? "All Categories"
      : `${
          categories.filter((c: Category) => c.isSelected == true).length
        } Categories`
  }
  return (
    <Box className="categoriesBox">
      <Box className="brandsCheckBoxes" marginTop="25px">
        <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "500",
            letterSpacing: "0.1em",
            fontSize: "20px",
            lineHeight: "24px",
            marginBottom: "20px",
            color: "#000",
            fontStyle: "normal",
          }}
        >
          Categories
        </Typography>
        <FormGroup className="customCheckBoxes">
          {categories.map((category: Category, index: number) => (
            <FormControlLabel
              control={
                <Checkbox
                  key={index}
                  name={category.name}
                  checked={category.isSelected}
                  onChange={() => {
                    props.handleCategorySelected(category)
                  }}
                />
              }
              label={category.name}
            />
          ))}
        </FormGroup>
        <Typography
          sx={{
            fontFamily: "Barlow",
            fontWeight: "500",
            letterSpacing: "0.1em",
            fontSize: "16px",
            lineHeight: "21px",
            marginTop: "30px",
            color: "#000",
            fontStyle: "normal",
            background: "#E1E1E1",
            padding: "11px 22px",
            width: "100%",
            maxWidth: "373px",
            borderRadius: "4px",
          }}
        >
          <b>Selected:</b>
          {renderTotalSelectedCategories()}
        </Typography>
      </Box>
    </Box>
  )
}
export default CategoriesSection
