import {ingredientsData} from '.././cookingdata.js'
import { getAllUniqueIngredientsFromRecipe } from '.././cookingUtils.js'
import { memo } from "react"

function divWrapper(jsxElement){
    return (
        <div className="cooking-item-search-list">
            {jsxElement}
        </div>
    )
}

function SearchList({searchInput, isListHidden, byNameIsChecked, byIngredientIsChecked}){
    const start = performance.now()
    let contents = null

    // If searchInput is not blank
    if (searchInput){
        // Find items based on search conditions and add to array.
        const list = ingredientsData.filter(item => {
            const foundByName = byNameIsChecked ? item.name.toLowerCase().includes(searchInput.toLowerCase()) : false
            // Implement by Ingredient later I can't do this yet

            // Yeah I don't know if I can make this more compact without complicating the logic
            let foundByIngredient = false
            //  If search by ingredient is checked
            if (byIngredientIsChecked){
                const uniqueItemsArr = getAllUniqueIngredientsFromRecipe(item?.recipe)
                //  Check if this item is used as an ingredient for any of array items's recipes.
                if (uniqueItemsArr){
                    foundByIngredient = uniqueItemsArr.some(
                        arrName => arrName.toLowerCase().startsWith(searchInput.toLowerCase())
                    )
                }

            }
            
            return foundByName || foundByIngredient
        })

        const listGenerate = performance.now()
        console.log(`Execution time for list generate: ${listGenerate - start} milliseconds`)

        //  If we found any items
        if (list.length > 0){
            //  Return that list as elements
            //  but only if the search input is still focused
            if (!isListHidden){

                const listElements = list.map(item =>{
                     return <li className="cooking-item-search-item" key={item.name}>
                            <div className="cooking-item-search-method" data-name={item.name}>{item.method ?? ''}</div>
                            <div className="cooking-item-search-name" data-name={item.name}>{item.name}</div>
                        </li>
                })

                contents = <ul>
                    {listElements}
                </ul>
            }
            // If hiding List
            else{
                contents = <p>Hiding {list.length} items.</p>
            }
        }
        else{
            contents = <p>No results..</p>
        }
        const listRender = performance.now()
        console.log(`Execution time for list render: ${listRender - start} milliseconds`)
    }
    else{
        contents = <p>Search Field is empty</p>
    }
    const end = performance.now()

    console.log(`Execution time: ${end - start} milliseconds`)
    
    
    return <div className="cooking-item-search-list">{contents}</div>
}

export default memo(SearchList)