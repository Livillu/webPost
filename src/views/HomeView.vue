<template>
	<w-flex justify-start class="blue-light5--bg pa3" style="height: 30px">
	  	<w-input style="width: 60px">Nameo</w-input>
		<w-input style="width: 60px">Name</w-input>
		<w-input style="width: 60px">Name</w-input>
		<w-input style="width: 60px">Name</w-input>
		<w-button class="ma1" bg-color="success">success</w-button>
	</w-flex>
	<w-flex>
		<div>
			<w-table
	  :headers="state.table.headers.filter(header => !header.hidden)"
	  :items="state.table.items"
	  class="mt2">
			</w-table>
		</div>	
	</w-flex>
	<w-flex column class="wrapper">
	  <div class="box shrink"></div>
	  <div class="box shrink"></div>
	  <div class="spacer"></div>
	  <div class="box shrink"></div>
	</w-flex>
</template>

<script setup>
	import { reactive } from 'vue'	

	const state=reactive({
		table: {
		    headers: [
		      { label: 'ID', key: 'id', hidden: false },
		      { label: 'First name', key: 'firstName', hidden: false },
		      { label: 'Last name', key: 'lastName', hidden: false }
		    ],
		    items: [
		      { id: 1, firstName: 'Floretta', lastName: 'Sampson' },
		      { id: 2, firstName: 'Nellie', lastName: 'Lynn' },
		      { id: 3, firstName: 'Rory', lastName: 'Bristol' },
		      { id: 4, firstName: 'Daley', lastName: 'Elliott' },
		      { id: 5, firstName: 'Virgil', lastName: 'Carman' }
		    ]
		}
	})

</script>

